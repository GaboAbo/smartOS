const basic = {
  container: "flex justify-center items-center ",
  header: "text-center font-bold text-slate-800 ",
  text: "sm:text-md md:text-xl ",
  text_input:
    "w-full h-full py-0 m-0 border-2 border-gray-300 bg-white rounded-sm ",
  pressable: "rounded-sm justify-center w-full h-full ",
  selector:
    "border-gray-500 border-4 border-md h-16 bg-white items-center justify-center ",
};

export const container = {
  full: basic.container + "w-full h-full bg-zinc-400 gap-y-4",
  protocol: "flex-1",
  controls: "flex flex-row justify-between my-1",
  section: "border-4 border-slate-500 rounded-sm mb-1 py-1",
  section_row: basic.container + "flex-row p-1 px-2 gap-2 h-20",
  header: basic.container + "w-full h-16 bg-zinc-300 rounded-md",
  card: basic.container + "w-full bg-zinc-200 rounded-sm mb-2 px-1 py-0.5",
  row: basic.container + "w-full flex-row justify-around my-0.5",
  cell: basic.container + "h-[50] bg-zinc-50",
  input: basic.container + "w-full h-20 bg-zinc-50 rounded-md",
  filter: basic.container + "w-full h-full",
};

export const header = {
  title: basic.header + "sm:text-2xl md:text-3xl",
  sub: basic.header + "sm:text-xl md:text-2xl",
};

export const text = {
  base: basic.text + "text-slate-800",
  blue: basic.text + "text-blue-500",
  green: basic.text + "text-green-800",
  yellow: basic.text + "text-yellow-800",
  red: basic.text + "text-red-800",
  white: basic.text + "text-white",

  pressable: "text-center font-bold sm:text-xl md:text-2xl text-white",

  loading: basic.text + "text-blue-800 text-center font-bold",
  information: basic.text + "text-slate-800 font-semibold self-center",

  selector_d: "sm:text-xl md:text-2xl text-slate-800 font-semibold",
  selector_e: "sm:text-xl md:text-2xl text-green-900 font-semibold",
};

export const text_input = {
  basic: basic.text_input + "sm:text-sm md:text-xl",
};

export const pressable = {
  submit: basic.pressable + "bg-blue-600",
  linked: basic.pressable + "bg-blue-600",
  back: basic.pressable + "bg-slate-600",
  nav: basic.pressable + "bg-blue-500",
  filter: basic.pressable + "bg-teal-600",
};

export const selector = {
  disable: basic.selector + "w-full",
  enable: "border-green-400 bg-green-50",
};
