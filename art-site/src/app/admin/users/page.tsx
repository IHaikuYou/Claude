"use client";

import { Users, Shield, UserCheck } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">User Management</h1>
        <p className="text-white/50 text-sm">
          Manage admin users and permissions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <Users size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Total Users</span>
          </div>
          <p className="text-2xl font-serif text-white">1</p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Admins</span>
          </div>
          <p className="text-2xl font-serif text-white">1</p>
        </div>
        <div className="bg-black border border-[#C0C0C0]/20 rounded-lg p-5">
          <div className="flex items-center gap-3 mb-2">
            <UserCheck size={18} className="text-[#C0C0C0]/60" />
            <span className="text-sm text-white/50">Active Sessions</span>
          </div>
          <p className="text-2xl font-serif text-white">0</p>
        </div>
      </div>

      <div className="border border-[#C0C0C0]/20 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#C0C0C0]/20 bg-[#C0C0C0]/5">
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Name
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Email
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-[#C0C0C0] uppercase tracking-wider">
                Role
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C0C0C0]/10">
            <tr>
              <td colSpan={3} className="px-6 py-12 text-center">
                <p className="text-sm text-white/40">
                  User data will appear here once connected to the database.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
