import { redirect } from "next/navigation";

// The open breakdown was closed on 2026-12-19: the playbook now goes out for an email.
export default function Christmas() {
  redirect("/christmas-playbook");
}
