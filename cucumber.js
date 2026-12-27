
module.exports = {
  default: {
   
    requireModule: ["ts-node/register"],

    require: [
      "features/step-definitions/**/*.ts",
      "support/**/*.ts"
    ],

    format: ["progress"],
    publishQuiet: true
  }
};

/*

tsconfig.json = TypeScript settings
playwright.config.ts = Playwright settings
package.json = Dependencies
package-lock.json = Locked package versions
cucumber.js = Cucumber settings 

*/
