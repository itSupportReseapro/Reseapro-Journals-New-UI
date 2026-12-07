import Image from "next/image";
import ArrowIcon from "../../icons/button-icon/arrow-right.svg";

export default function PrimaryRightIcon() {
  return (
    <Image
      src={ArrowIcon}
      alt=""
      aria-hidden="true"
      data-button-arrow="true"
    />
  );
}
