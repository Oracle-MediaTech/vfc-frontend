"use client";

import { Button } from "@/components/ui/button";
import { departmentService } from "@/services/departmentService";
import { IDepartment } from "@/types/department";
import { Plus, Upload, Users } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";
import { AddMembersDialog } from "./components/AddMembersDialog";
import DeptMembersTable from "./components/DeptMembersTable";
import { userService } from "@/services/userService";
import {
   AccountStatus,
   IUser,
   UpdateChurchJourneyPayload,
   UpdateUserPayload,
   UserFilterParams,
} from "@/types/user";
import { EditUserDialog } from "../_components/EditUserDialog";
import { ChurchJourneyDialog } from "../_components/ChurchJourneyDialog";
import { SetPasswordDialog } from "../_components/SetPasswordDialog";

const FILTERS: UserFilterParams = {
   page: 1,
   limit: 1,
   search: "",
   accountStatus: "ACTIVE",
   gender: "ALL",
};

export default function DepartmentPage() {
   const [loading, setLoading] = useState(true);
   const searchParams = useSearchParams();
   const departmentId = searchParams.get("id");
   const [department, setDepartment] = useState<IDepartment | null>(null);
   const [filters, setFilters] = useState<UserFilterParams>(FILTERS);

   const [searchInput, setSearchInput] = useState("");

   const [editUser, setEditUser] = useState<IUser | null>(null);
   const [journeyUser, setJourneyUser] = useState<IUser | null>(null);
   const [passwordUser, setPasswordUser] = useState<IUser | null>(null);

   const [manageDepartment, setManageDepartment] = useState<IDepartment | null>(
      null,
   );

   const fetchDepartment = useCallback(async () => {
      if (departmentId) {
         setLoading(true);
         try {
            const res = await departmentService.getDepartmentById(departmentId);
            setDepartment(res);
         } catch (error) {
            console.error("Failed to fetch department:", error);
         } finally {
            setLoading(false);
         }
      }
   }, [departmentId]);

   useEffect(() => {
      fetchDepartment();
   }, [fetchDepartment]);

   useEffect(() => {
      const timeout = setTimeout(() => {
         setFilters((prev) => {
            const next = searchInput || undefined;
            if (prev.search === next) return prev;
            return { ...prev, search: next, page: 1 };
         });
      }, 300);
      return () => clearTimeout(timeout);
   }, [searchInput]);

   const handleFilterChange = (key: string, value: string) => {
      setFilters((prev) => ({
         ...prev,
         [key]: value === "ALL" ? undefined : value,
         page: 1,
      }));
   };

   const handleSendInvite = async (user: IUser) => {
      if (!user.id) return;
      if (
         !confirm(
            `Send a password-setup invite email to ${user.firstName} ${user.lastName} (${user.email})?`,
         )
      ) {
         return;
      }
      await userService.sendInvite(user.id);
   };

   const handleUpdateStatus = async (user: IUser, status: AccountStatus) => {
      if (!user.id) return;
      if (!confirm(`Set ${user.firstName} ${user.lastName} to ${status}?`))
         return;
      await userService.updateAccountStatus(user.id, status);
      fetchDepartment();
   };

   const handleEditMemberSave = async (id: string, data: UpdateUserPayload) => {
      await userService.updateUser(id, data);
      fetchDepartment();
   };

   const handleChurchJourneySave = async (
      id: string,
      data: UpdateChurchJourneyPayload,
   ) => {
      await userService.updateChurchJourney(id, data);
      fetchDepartment();
   };

   const handleSetPassword = async (id: string, password: string) => {
      await userService.setPassword(id, password);
   };

   const handleAddMembers = async (deptId: string, userIds: string[]) => {
      const updated = await departmentService.addMembers(deptId, userIds);
      fetchDepartment();
   };

   const handleDeleteMember = async (user: IUser) => {
      if (!user.id || !confirm(`Delete ${user.firstName} ${user.lastName}?`))
         return;
      await userService.deleteUser(user.id);
      fetchDepartment();
   };

   const handleDeleteDepartment = async (dept: IDepartment) => {
      if (!confirm(`Delete department "${dept.name}"?`)) return;
      await departmentService.deleteDepartment(dept.id);
      // fetchDepartments();
      // navigate("/admin/departments");
   };

   const handleAssignHead = async (deptId: string, userId: string) => {
      const updated = await departmentService.assignHead(deptId, userId);
   };

   const handleAssignAssistantHead = async (deptId: string, userId: string) => {
      const updated = await departmentService.assignAssistantHead(deptId, [
         userId,
      ]);
   };

   const handleRemoveHead = async (deptId: string) => {
      const updated = await departmentService.removeHead(deptId);
   };

   const handleRemoveAsstHead = async (deptId: string, userId: string) => {
      const updated = await departmentService.removeAssistantHead(deptId, [
         userId,
      ]);
   };

   const handleRemoveMembers = async (deptId: string, userIds: string[]) => {
      const updated = await departmentService.removeMembers(deptId, userIds);
   };

   return (
      <>
         <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
               <div>
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                     {department?.name || "Department"}
                  </h1>
                  <p className="text-sm md:text-base text-gray-500">
                     {`${department?.members?.length || 0} total members`}
                  </p>
               </div>

               <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center w-full md:w-auto">
                  <Button
                     variant="outline"
                     onClick={() => setManageDepartment(department)}
                     className="w-full sm:w-auto active:scale-[0.98] transition-all py-2.5 rounded-xl flex items-center justify-center gap-2"
                  >
                     <Plus className="h-4 w-4" /> Add Members
                  </Button>
               </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
               <div className="flex-1 sm:col-span-2 min-w- full">
                  {/* <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" /> */}
                  <Input
                     placeholder="Search by name or email..."
                     value={searchInput}
                     onChange={(e) => setSearchInput(e.target.value)}
                     className="pl-9"
                  />
               </div>

               <Select
                  value={filters.gender || "ALL"}
                  onValueChange={(v) => handleFilterChange("gender", v)}
               >
                  <SelectTrigger className="w-full">
                     <SelectValue placeholder="Gender" />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value="ALL">All Genders</SelectItem>
                     <SelectItem value="MALE">Male</SelectItem>
                     <SelectItem value="FEMALE">Female</SelectItem>
                  </SelectContent>
               </Select>

               <Select
                  value={filters.accountStatus || "ALL"}
                  onValueChange={(v) => handleFilterChange("accountStatus", v)}
               >
                  <SelectTrigger className="w-full">
                     <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value="ALL">All Statuses</SelectItem>
                     <SelectItem value="ACTIVE">Active</SelectItem>
                     <SelectItem value="INACTIVE">Inactive</SelectItem>
                     <SelectItem value="SUSPENDED">Suspended</SelectItem>
                     <SelectItem value="ARCHIVED">Archived</SelectItem>
                  </SelectContent>
               </Select>
            </div>
         </div>

         {/* Table */}
         {loading ? (
            <div className="overflow-x-auto rounded-lg border">
               Loading members...
            </div>
         ) : (
            <DeptMembersTable
               data={department?.members}
               onEdit={(user) => setEditUser(user)}
               onChurchJourney={(user) => setJourneyUser(user)}
               onSetPassword={(user) => setPasswordUser(user)}
               onDeleteMember={handleDeleteMember}
               onSendInvite={handleSendInvite}
               onUpdateStatus={handleUpdateStatus}
            />
         )}

         <AddMembersDialog
            open={!!manageDepartment}
            onOpenChange={(open) => !open && setManageDepartment(null)}
            department={manageDepartment}
            onAddMembers={handleAddMembers}
         />

         <EditUserDialog
            open={!!editUser}
            onOpenChange={(open) => !open && setEditUser(null)}
            onSave={handleEditMemberSave}
            userData={editUser}
         />

         <ChurchJourneyDialog
            open={!!journeyUser}
            onOpenChange={(open) => !open && setJourneyUser(null)}
            user={journeyUser}
            onSave={handleChurchJourneySave}
         />

         <SetPasswordDialog
            open={!!passwordUser}
            onOpenChange={(open) => !open && setPasswordUser(null)}
            user={passwordUser}
            onSave={handleSetPassword}
         />
      </>
   );
}
