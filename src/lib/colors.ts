export const COLORS = [
  'blue',
  'red',
  'green',
  'pink',
  'purple',
  'orange',
] as const;

export type ColorValue = (typeof COLORS)[number];

export const colorOptions: {
  value: ColorValue;
  label: string;
  swatch: string;
}[] = [
  { value: 'blue', label: 'Blue', swatch: 'bg-blue-500' },
  { value: 'red', label: 'Red', swatch: 'bg-red-500' },
  { value: 'green', label: 'Green', swatch: 'bg-green-500' },
  { value: 'pink', label: 'Pink', swatch: 'bg-pink-500' },
  { value: 'purple', label: 'Purple', swatch: 'bg-purple-500' },
  { value: 'orange', label: 'Orange', swatch: 'bg-orange-500' },
];
