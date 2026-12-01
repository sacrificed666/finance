"use client";

import { useEffect, useState } from "react";

import { fetchProfile } from "@/features/profile/api/profile";

interface AccountName {
  name: string;
  email: string;
}

// The account's name and email for the shell, once the profile has answered
export const useAccountName = (): AccountName | null => {
  const [account, setAccount] = useState<AccountName | null>(null);
  // Asks the profile once; a shell gone before the answer ignores it
  useEffect(() => {
    let live = true;
    void fetchProfile().then((profile) => {
      if (live && profile) setAccount({ name: profile.name?.trim() ?? "", email: profile.email ?? "" });
    });
    return () => {
      live = false;
    };
  }, []);
  return account;
};
