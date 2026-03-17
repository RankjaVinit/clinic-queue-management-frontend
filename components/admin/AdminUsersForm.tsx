import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { CreateAdminUserPayload } from "@/store/slices/adminSlice";

type AdminUsersFormProps = {
  form: CreateAdminUserPayload;
  formError: string | null;
  createUserError: string | null;
  createUserSuccess: string | null;
  isCreatingUser: boolean;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  onSubmit: (event: React.FormEvent) => void;
};

export default function AdminUsersForm({
  form,
  formError,
  createUserError,
  createUserSuccess,
  isCreatingUser,
  onChange,
  onSubmit,
}: AdminUsersFormProps) {
  return (
    <div className="p-3">
      <h2 className="mb-1 text-base font-semibold text-gray-800">
        Add receptionist, doctor, or patient
      </h2>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="Name"
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="At least 3 characters"
        />

        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          placeholder="Min 6 characters"
        />

        <Select
          label="Role"
          name="role"
          value={form.role}
          onChange={onChange}
          options={[
            { label: "Patient", value: "patient" },
            { label: "Doctor", value: "doctor" },
            { label: "Receptionist", value: "receptionist" },
          ]}
        />

        <Input
          label="Phone (optional)"
          name="phone"
          value={form.phone ?? ""}
          onChange={onChange}
        />

        <div className="flex items-end sm:col-span-2 lg:col-span-3">
          {(formError || createUserError) && (
            <p className="mr-4 text-sm text-red-600">
              {formError ?? createUserError}
            </p>
          )}
          {createUserSuccess && (
            <p className="mr-4 text-sm text-teal-700">{createUserSuccess}</p>
          )}
          <Button type="submit" disabled={isCreatingUser}>
            {isCreatingUser ? "Adding..." : "Add user"}
          </Button>
        </div>
      </form>
    </div>
  );
}
