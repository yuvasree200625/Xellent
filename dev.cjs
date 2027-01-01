require("child_process").spawnSync("node",["node_modules/next/dist/bin/next","dev","--webpack","-H","127.0.0.1","-p",process.env.PORT||"3000"],{stdio:"inherit"})
