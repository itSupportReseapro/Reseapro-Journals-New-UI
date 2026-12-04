import Image from "next/image";
import UserIcon from "../../icons/button-icon/user.svg";

export default function PrimaryLeftIcon() {
  return <Image src={UserIcon} alt="" aria-hidden="true" />;
}
