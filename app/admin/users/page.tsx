"use client";

import AdminUsersForm from "@/components/admin/AdminUsersForm";
import AdminUsersTable from "@/components/admin/AdminUsersTable";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  clearCreateUserStatus,
  createUserThunk,
  fetchUsersThunk,
  type CreateAdminUserPayload,
} from "@/store/slices/adminSlice";
import { useEffect, useState } from "react";

export default function AdminUsersPage() {
  const dispatch = useAppDispatch();
  const {
    users,
    isUsersLoading,
    usersError,
    isCreatingUser,
    createUserError,
    createUserSuccess,
  } = useAppSelector((s) => s.admin);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<CreateAdminUserPayload>({
    name: "",
    email: "",
    password: "",
    role: "patient",
    phone: "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    void dispatch(fetchUsersThunk());
  }, [dispatch]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev: CreateAdminUserPayload) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    dispatch(clearCreateUserStatus());

    if (form.name.trim().length < 3) {
      setFormError("Name must be at least 3 characters.");
      return;
    }
    if (form.password.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return;
    }

    const payload: CreateAdminUserPayload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
    };
    if (form.phone?.trim()) payload.phone = form.phone.trim();

    const result = await dispatch(createUserThunk(payload));

    if (createUserThunk.fulfilled.match(result)) {
      setForm({
        name: "",
        email: "",
        password: "",
        role: "patient",
        phone: "",
      });
      setIsModalOpen(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormError(null);
    dispatch(clearCreateUserStatus());
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-teal-700">Clinic Users</h1>
        <Button onClick={() => setIsModalOpen(true)}>+ Add User</Button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Add New User"
      >
        <AdminUsersForm
          form={form}
          formError={formError}
          createUserError={createUserError}
          createUserSuccess={createUserSuccess}
          isCreatingUser={isCreatingUser}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </Modal>

      <AdminUsersTable
        users={users}
        isUsersLoading={isUsersLoading}
        usersError={usersError}
      />
    </div>
  );
}
