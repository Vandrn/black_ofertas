import * as React from "react"
import { SVGProps } from "react"

const GooglePlayIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    {...props}
  >
    {/* REEMPLAZAMOS EL PATH Y ELIMINAMOS EL TRANSFORM INNECESARIO */}
    <path
      fill="currentColor"
      d="M2.57 0.354a2.29 2.29 0 0 0-2.29 2.29V21.36a2.29 2.29 0 0 0 2.29 2.29L21.43 12.007L2.57 0.354Z"
    />
  </svg>
);
export default GooglePlayIcon;

