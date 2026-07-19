//Dropdown--Perform an activity on various dropdown.(Day ,Month ,Year,Country ,City)

import test from '@playwright/test';
test("Rediff Dropdown TC",async({page})=>
{
//Open an Url    
await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
//Select Day
let day=await page.locator('//select[@class="day"]').selectOption("07"); //Value
console.log("Day is:"+day);

//Select Month
let month=await page.locator('//select[@class="middle month"]').selectOption({index:6}); //Index
console.log("Month is:"+month);

//Select Year
let year=await page.locator('//select[@class="year"]').selectOption("1989"); //Text
console.log("Year is:"+year);

//Select Country
let country=await page.locator('//select[@id="country"]').selectOption("India");
console.log("Country is:"+country);

//Select City
let city=await page.locator('//select[contains(@name,"city")]').selectOption("Hyderabad");
console.log("City is:"+city);

});


