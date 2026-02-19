"use client";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialName?: string;
  initialUniversity?: string;
  onSave?: (data: { full_name: string; university: string }) => void;
}

export function EditProfileModal({
  isOpen,
  onClose,
  initialName = "",
  initialUniversity = "",
  onSave,
}: EditProfileModalProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const full_name = (form.elements.namedItem("full_name") as HTMLInputElement).value;
    const university = (form.elements.namedItem("university") as HTMLInputElement).value;
    onSave?.({ full_name, university });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit profile" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input name="full_name" label="Full name" defaultValue={initialName} />
        <Input name="university" label="University" defaultValue={initialUniversity} />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
