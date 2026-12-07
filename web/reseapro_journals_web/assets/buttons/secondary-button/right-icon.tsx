import Image from "next/image";
import ArrowIcon from "../../icons/button-icon/arrow-up-right.svg";

export default function SecondaryRightIcon() {
  return (
    <Image
      src={ArrowIcon}
      alt=""
      aria-hidden="true"
      data-button-arrow="true"
    />
  );
}
