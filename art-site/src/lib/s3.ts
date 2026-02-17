const AWS_REGION = process.env.AWS_S3_REGION || "us-east-1";
const AWS_BUCKET = process.env.AWS_S3_BUCKET_NAME || "";
const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY_ID || "";
const AWS_SECRET_KEY = process.env.AWS_SECRET_ACCESS_KEY || "";

async function signRequest(
  method: string,
  path: string,
  headers: Record<string, string>,
  body?: ArrayBuffer
) {
  const encoder = new TextEncoder();
  const now = new Date();
  const dateStamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const dateOnly = dateStamp.substring(0, 8);

  headers["x-amz-date"] = dateStamp;
  headers["host"] = `${AWS_BUCKET}.s3.${AWS_REGION}.amazonaws.com`;

  const payloadHash = body
    ? Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", body)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
    : "UNSIGNED-PAYLOAD";

  headers["x-amz-content-sha256"] = payloadHash;

  const signedHeaders = Object.keys(headers)
    .map((k) => k.toLowerCase())
    .sort()
    .join(";");

  const canonicalHeaders = Object.keys(headers)
    .map((k) => k.toLowerCase())
    .sort()
    .map((k) => `${k}:${headers[k.charAt(0).toUpperCase() + k.slice(1)] || headers[k]}`)
    .join("\n");

  const canonicalRequest = [method, path, "", canonicalHeaders + "\n", signedHeaders, payloadHash].join("\n");

  const scope = `${dateOnly}/${AWS_REGION}/s3/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    dateStamp,
    scope,
    Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(canonicalRequest))))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(""),
  ].join("\n");

  async function hmac(key: ArrayBuffer, data: string): Promise<ArrayBuffer> {
    const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    return await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(data));
  }

  const initialKey = encoder.encode("AWS4" + AWS_SECRET_KEY);
  let signingKey = await hmac(initialKey.buffer as ArrayBuffer, dateOnly);
  signingKey = await hmac(signingKey, AWS_REGION);
  signingKey = await hmac(signingKey, "s3");
  signingKey = await hmac(signingKey, "aws4_request");

  const signature = Array.from(new Uint8Array(await crypto.subtle.sign(
    "HMAC",
    await crypto.subtle.importKey("raw", signingKey, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]),
    encoder.encode(stringToSign)
  )))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  headers["Authorization"] = `AWS4-HMAC-SHA256 Credential=${AWS_ACCESS_KEY}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return headers;
}

export async function uploadToS3(file: Buffer | ArrayBuffer, key: string, contentType: string): Promise<string> {
  const path = `/${key}`;
  const url = `https://${AWS_BUCKET}.s3.${AWS_REGION}.amazonaws.com${path}`;
  const bytes = file instanceof Buffer
    ? new Uint8Array(file.buffer, file.byteOffset, file.byteLength)
    : new Uint8Array(file);
  const body = bytes.buffer as ArrayBuffer;

  const headers = await signRequest("PUT", path, { "Content-Type": contentType }, body);

  const response = await fetch(url, {
    method: "PUT",
    headers,
    body: new Uint8Array(body),
  });

  if (!response.ok) {
    throw new Error(`S3 upload failed: ${response.statusText}`);
  }

  return url;
}

export async function deleteFromS3(key: string): Promise<void> {
  const path = `/${key}`;
  const url = `https://${AWS_BUCKET}.s3.${AWS_REGION}.amazonaws.com${path}`;

  const headers = await signRequest("DELETE", path, {});

  const response = await fetch(url, { method: "DELETE", headers });

  if (!response.ok) {
    throw new Error(`S3 delete failed: ${response.statusText}`);
  }
}

export function getS3Url(key: string): string {
  return `https://${AWS_BUCKET}.s3.${AWS_REGION}.amazonaws.com/${key}`;
}
