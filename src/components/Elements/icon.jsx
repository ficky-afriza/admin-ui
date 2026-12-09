import OverviewSVG from "../../assets/icons/Overview.svg?react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import EditIcon from "@mui/icons-material/Edit";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FlagIcon from "@mui/icons-material/Flag";
import HomeIcon from "@mui/icons-material/Home";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import MovieIcon from "@mui/icons-material/Movie";
import PaymentsIcon from "@mui/icons-material/Payments";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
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
  Adobe: createMuiIcon(PictureAsPdfIcon),
  Figma: createMuiIcon(DesignServicesIcon),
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
  Mastercard: createMuiIcon(CreditCardIcon),
  Visa: createMuiIcon(CreditCardIcon),
  Brac: createMuiIcon(AccountBalanceIcon),
  Target: createMuiIcon(TargetIcon),
  Award: createMuiIcon(EmojiEventsIcon),
};

export default Icon;
