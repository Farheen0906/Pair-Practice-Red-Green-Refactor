const { countVowel } = require("../countVowel");

describe("countVowel", () => {
   
    test("It should filter vowels", ()=> {
    expect(countVowel("Hello")).toEqual(["e", "o"]);
  });

  test("Edge case: no vowels", () => {
    expect(countVowel("rhythm")).toEqual([]);
  });

  test("Negative case: empty string", () => {
    expect(countVowel("")).toEqual([]);
  });
});
