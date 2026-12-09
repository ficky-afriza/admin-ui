import React from "react";
import OverviewSVG from "../../assets/icons/Overview.svg?react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import EditIcon from "@mui/icons-material/Edit";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FlagIcon from "@mui/icons-material/Flag";
import HomeIcon from "@mui/icons-material/Home";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import MovieIcon from "@mui/icons-material/Movie";
import PaymentsIcon from "@mui/icons-material/Payments";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import SettingsIcon from "@mui/icons-material/Settings";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import TargetIcon from "@mui/icons-material/TrackChanges";

const createMuiIcon = (IconComponent) =>
  ({ size = 24, width, height, color = "currentColor", ...props }) => (
    <IconComponent
      sx={{
        width: width ?? size,
        height: height ?? size,
        color,
      }}
      {...props}
    />
  );

const FigmaIcon = ({ size = 20 }) => (
  <React.Fragment>
    <span
      role="img"
      aria-label="Figma"
      className="inline-grid align-middle"
      style={{
        width: size * 0.7,
        height: size,
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
      }}
    >
      <span style={{ backgroundColor: "#f24e1e", borderRadius: "50% 0 0 50%" }} />
      <span style={{ backgroundColor: "#ff7262", borderRadius: "0 50% 50% 0" }} />
      <span style={{ backgroundColor: "#a259ff", borderRadius: "50% 0 0 50%" }} />
      <span style={{ backgroundColor: "#1abcfe", borderRadius: "50%" }} />
      <span style={{ backgroundColor: "#0acf83", borderRadius: "50% 0 0 50%" }} />
    </span>
  </React.Fragment>
);

const AdobeIcon = ({ size = 20 }) => (
  <React.Fragment>
    <svg
      role="img"
      aria-label="Adobe"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="inline-block align-middle"
    >
      <path
        fill="#ed1c24"
        d="M0 24 9.2 0h5.6L5.6 24H0Zm9.5 0 2.5-6.2h4.2L18.6 24h-9.1Zm8.7-24h5.8L24 24h-5.7L13 10.6 18.2 0Z"
      />
    </svg>
  </React.Fragment>
);

const Icon = {
  Overview: ({ size = 24, width, height, color = "currentColor", ...props }) => (
    <OverviewSVG
      width={width ?? size}
      height={height ?? size}
      stroke={color}
      {...props}
    />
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
  Adobe: AdobeIcon,
  Figma: FigmaIcon,
  Food: createMuiIcon(RestaurantIcon),
  Gamepad: createMuiIcon(SportsEsportsIcon),
  House: createMuiIcon(HomeIcon),
  Movie: createMuiIcon(MovieIcon),
  Other: createMuiIcon(CategoryIcon),
  Shopping: createMuiIcon(ShoppingBagIcon),
  Transport: createMuiIcon(DirectionsCarIcon),
  ArrowRight: createMuiIcon(ArrowForwardIcon),
  ArrowDown: createMuiIcon(ArrowDownwardIcon),
  ArrowUp: createMuiIcon(ArrowUpwardIcon),
  ArrowUpRight: createMuiIcon(ArrowForwardIcon),
  Edit: createMuiIcon(EditIcon),
  Mastercard: ({ size = 40 }) => (
    <React.Fragment>
      <span
        aria-label="Mastercard"
        className="inline-flex items-center"
        style={{ width: size, height: size * 0.6 }}
      >
        <span
          className="rounded-full"
          style={{
            width: size * 0.55,
            height: size * 0.55,
            backgroundColor: "#eb001b",
          }}
        />
        <span
          className="-ml-[22%] rounded-full"
          style={{
            width: size * 0.55,
            height: size * 0.55,
            backgroundColor: "#f79e1b",
          }}
        />
      </span>
    </React.Fragment>
  ),
  Visa: createMuiIcon(CreditCardIcon),
  Brac: createMuiIcon(AccountBalanceIcon),
  Target: createMuiIcon(TargetIcon),
  Award: createMuiIcon(EmojiEventsIcon),
};

export default Icon;
