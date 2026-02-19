import React from 'react'

export default function MoveUpRight(props: React.SVGProps<SVGSVGElement>): React.JSX.Element {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={props.fill}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_640_1192)">
        <path d="M6 6V8H14.59L5 17.59L6.41 19L16 9.41V18H18V6H6Z" />
      </g>
      <defs>
        <clipPath id="clip0_640_1192">
          <rect width="24" height="24" />
        </clipPath>
      </defs>
    </svg>
  )
}
