const basic = {
  container: "flex justify-center items-center ",
  header: "text-center font-bold text-slate-800 ",
  text: "sm:text-md md:text-xl ",
  text_input: "w-full h-full py-0 border-2 border-gray-300 bg-white rounded-md ",
  pressable: "rounded-md justify-center w-full h-16 ",
  selector:
    "border-gray-500 border-4 border-md h-16 my-4 bg-white items-center justify-center ",
};

export const container = {
  full: basic.container + "w-full h-full bg-zinc-400 gap-y-4",
  protocol: "flex-1",
  controls: "flex flex-row justify-between my-4",
  section: "border-4 border-slate-500 rounded-sm mb-1",
  section_row: basic.container + "flex-row p-1 px-2 gap-2 h-20",
  card: basic.container + "w-full bg-zinc-200 rounded-md px-2",
  header: basic.container + "w-full h-20 bg-zinc-300 rounded-md",
  row: basic.container + "w-full h-16 bg-zinc-200 flex-row justify-between p-2",
  cell: basic.container + "h-full bg-zinc-50 rounded-md",
  input: basic.container + "w-full h-20 bg-zinc-50 rounded-md p-2",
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

  loading: basic.text + "text-blue-800 text-center font-bold",
  information: basic.text + "text-slate-800 font-semibold self-center",
};

export const text_input = {
  basic: basic.text_input + "sm:text-sm md:text-xl",
};

export const pressable = {
  submit: basic.pressable + "bg-blue-500",
  linked: basic.pressable + "bg-blue-500",
  back: basic.pressable + "bg-amber-500",
  nav: basic.pressable + "bg-blue-500",
  filter: basic.pressable + "bg-teal-500",
};

export const selector = {
  disable: basic.selector + "w-full",
  enable: "border-green-500",
};
