const esbuild = require("esbuild");


esbuild.build({

    entryPoints: [
        "enrollment-test.ts"
    ],

    bundle: true,

    outfile: "enrollment-test.js",

    platform: "neutral",

    external: [
        "k6",
        "k6/http"
    ]

})
.then(() => {
    console.log("Build completed");
})
.catch(() => {
    process.exit(1);
});