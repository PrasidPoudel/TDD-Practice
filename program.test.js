import { Capitalize, reverseString, CaseserChiper,Calculator,analyzeArray } from "./program.js";
test("The String is reveresed", () => {
  expect(reverseString("Hello")).toBe("olleH");
});
test("The Capitalized function is", () => {
  expect(Capitalize("brother")).toBe("Brother");
});
test("CaseserChiper is", () => {
  expect(CaseserChiper("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
test("Object Testing",()=>{
  expect(Calculator.divide(0,0)).toBe(NaN)
})
test('object assignment', () => {
  const object = analyzeArray([1,2,3,4,5])
  expect(object.length()).toBe(5);
});