import React from "react";
import OverviewSVG from "../../assets/icons/Overview.svg?react";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PaymentsIcon from "@mui/icons-material/Payments";
import FlagIcon from "@mui/icons-material/Flag";
import SettingsIcon from "@mui/icons-material/Settings";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LogoutIcon from "@mui/icons-material/Logout";

const createMuiIcon = (IconComponent) =>
  ({ size = 24, color = "currentColor", ...props }) => (
    <IconComponent sx={{ fontSize: size, color }} {...props} />
  );

const Icon = {
  Overview: ({ size = 24, color = "currentColor", ...props }) => (
    <OverviewSVG width={size} height={size} stroke={color} {...props} />
  ),
  Transaction: createMuiIcon(ReceiptLongIcon),
  Balance: createMuiIcon(AccountBalanceWalletIcon),
  Bill: createMuiIcon(ReceiptIcon),
  Expense: createMuiIcon(PaymentsIcon),
  Goal: createMuiIcon(FlagIcon),
  Setting: createMuiIcon(SettingsIcon),
  Detail: createMuiIcon(KeyboardArrowDownIcon),
  ChevronRight: createMuiIcon(ChevronRightIcon),
  Logout: createMuiIcon(LogoutIcon),
};

export default Icon;