"use client"

const InputCustom = (props) => {
  return (
    <div className="relative mt-3">
      <span className="absolute -top-3 left-2 bg-blue-400 px-2 text-white rounded-md">
        {props.title}
      </span>
      <input
        {...props}
        className={`p-1 pt-3 px-3 w-full border rounded-sm focus:outline-none ${props.readOnly ? "bg-gray-200" : "bg-transparent"}`}
      />
    </div>
  )
}

export { InputCustom }
