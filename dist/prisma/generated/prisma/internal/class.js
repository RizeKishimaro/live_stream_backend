"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.8.0",
    "engineVersion": "3c6e192761c0362d496ed980de936e2f3cebcd3a",
    "activeProvider": "postgresql",
    "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider     = \"prisma-client\"\n  output       = \"./generated/prisma\"\n  moduleFormat = \"cjs\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel User {\n  id        String   @id @default(uuid())\n  name      String\n  email     String   @unique\n  password  String\n  isActive  Boolean  @default(false)\n  googleId  String?\n  avatarUrl String?\n  bio       String?\n  joinedAt  DateTime @default(now())\n  streams   Stream[]\n}\n\nmodel Stream {\n  id         String   @id @default(uuid())\n  streamKey  String\n  streamUrl  String?\n  streamerId String\n  streamer   User     @relation(fields: [streamerId], references: [id])\n  streamAt   DateTime @default(now())\n  endedAt    DateTime @updatedAt\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"googleId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"avatarUrl\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"bio\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"joinedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"streams\",\"kind\":\"object\",\"type\":\"Stream\",\"relationName\":\"StreamToUser\"}],\"dbName\":null},\"Stream\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"streamKey\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"streamUrl\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"streamerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"streamer\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"StreamToUser\"},{\"name\":\"streamAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"endedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"streamer\",\"streams\",\"_count\",\"User.findUnique\",\"User.findUniqueOrThrow\",\"User.findFirst\",\"User.findFirstOrThrow\",\"User.findMany\",\"data\",\"User.createOne\",\"User.createMany\",\"User.createManyAndReturn\",\"User.updateOne\",\"User.updateMany\",\"User.updateManyAndReturn\",\"create\",\"update\",\"User.upsertOne\",\"User.deleteOne\",\"User.deleteMany\",\"having\",\"_min\",\"_max\",\"User.groupBy\",\"User.aggregate\",\"Stream.findUnique\",\"Stream.findUniqueOrThrow\",\"Stream.findFirst\",\"Stream.findFirstOrThrow\",\"Stream.findMany\",\"Stream.createOne\",\"Stream.createMany\",\"Stream.createManyAndReturn\",\"Stream.updateOne\",\"Stream.updateMany\",\"Stream.updateManyAndReturn\",\"Stream.upsertOne\",\"Stream.deleteOne\",\"Stream.deleteMany\",\"Stream.groupBy\",\"Stream.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"streamKey\",\"streamUrl\",\"streamerId\",\"streamAt\",\"endedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"name\",\"email\",\"password\",\"isActive\",\"googleId\",\"avatarUrl\",\"bio\",\"joinedAt\",\"every\",\"some\",\"none\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\"]"),
    graph: "bxIgDQQAAEoAICwAAEUAMC0AAAkAEC4AAEUAMC8BAAAAAUABAEYAIUEBAAAAAUIBAEYAIUMgAEcAIUQBAEgAIUUBAEgAIUYBAEgAIUdAAEkAIQEAAAABACAKAwAATAAgLAAASwAwLQAAAwAQLgAASwAwLwEARgAhMAEARgAhMQEASAAhMgEARgAhM0AASQAhNEAASQAhAgMAAGkAIDEAAE0AIAoDAABMACAsAABLADAtAAADABAuAABLADAvAQAAAAEwAQBGACExAQBIACEyAQBGACEzQABJACE0QABJACEDAAAAAwAgAQAABAAwAgAABQAgAQAAAAMAIAEAAAABACANBAAASgAgLAAARQAwLQAACQAQLgAARQAwLwEARgAhQAEARgAhQQEARgAhQgEARgAhQyAARwAhRAEASAAhRQEASAAhRgEASAAhR0AASQAhBAQAAGgAIEQAAE0AIEUAAE0AIEYAAE0AIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAoEAABnACAvAQAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDIAAAAAFEAQAAAAFFAQAAAAFGAQAAAAFHQAAAAAEBCwAADgAgCS8BAAAAAUABAAAAAUEBAAAAAUIBAAAAAUMgAAAAAUQBAAAAAUUBAAAAAUYBAAAAAUdAAAAAAQELAAAQADABCwAAEAAwCgQAAFoAIC8BAFEAIUABAFEAIUEBAFEAIUIBAFEAIUMgAFkAIUQBAFIAIUUBAFIAIUYBAFIAIUdAAFMAIQIAAAABACALAAATACAJLwEAUQAhQAEAUQAhQQEAUQAhQgEAUQAhQyAAWQAhRAEAUgAhRQEAUgAhRgEAUgAhR0AAUwAhAgAAAAkAIAsAABUAIAIAAAAJACALAAAVACADAAAAAQAgEgAADgAgEwAAEwAgAQAAAAEAIAEAAAAJACAGBQAAVgAgGAAAWAAgGQAAVwAgRAAATQAgRQAATQAgRgAATQAgDCwAAEEAMC0AABwAEC4AAEEAMC8BADYAIUABADYAIUEBADYAIUIBADYAIUMgAEIAIUQBADcAIUUBADcAIUYBADcAIUdAADgAIQMAAAAJACABAAAbADAXAAAcACADAAAACQAgAQAACgAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAHAwAAVQAgLwEAAAABMAEAAAABMQEAAAABMgEAAAABM0AAAAABNEAAAAABAQsAACQAIAYvAQAAAAEwAQAAAAExAQAAAAEyAQAAAAEzQAAAAAE0QAAAAAEBCwAAJgAwAQsAACYAMAcDAABUACAvAQBRACEwAQBRACExAQBSACEyAQBRACEzQABTACE0QABTACECAAAABQAgCwAAKQAgBi8BAFEAITABAFEAITEBAFIAITIBAFEAITNAAFMAITRAAFMAIQIAAAADACALAAArACACAAAAAwAgCwAAKwAgAwAAAAUAIBIAACQAIBMAACkAIAEAAAAFACABAAAAAwAgBAUAAE4AIBgAAFAAIBkAAE8AIDEAAE0AIAksAAA1ADAtAAAyABAuAAA1ADAvAQA2ACEwAQA2ACExAQA3ACEyAQA2ACEzQAA4ACE0QAA4ACEDAAAAAwAgAQAAMQAwFwAAMgAgAwAAAAMAIAEAAAQAMAIAAAUAIAksAAA1ADAtAAAyABAuAAA1ADAvAQA2ACEwAQA2ACExAQA3ACEyAQA2ACEzQAA4ACE0QAA4ACEOBQAAOgAgGAAAQAAgGQAAQAAgNQEAAAABNgEAAAAENwEAAAAEOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEAPwAhPQEAAAABPgEAAAABPwEAAAABDgUAAD0AIBgAAD4AIBkAAD4AIDUBAAAAATYBAAAABTcBAAAABTgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBADwAIT0BAAAAAT4BAAAAAT8BAAAAAQsFAAA6ACAYAAA7ACAZAAA7ACA1QAAAAAE2QAAAAAQ3QAAAAAQ4QAAAAAE5QAAAAAE6QAAAAAE7QAAAAAE8QAA5ACELBQAAOgAgGAAAOwAgGQAAOwAgNUAAAAABNkAAAAAEN0AAAAAEOEAAAAABOUAAAAABOkAAAAABO0AAAAABPEAAOQAhCDUCAAAAATYCAAAABDcCAAAABDgCAAAAATkCAAAAAToCAAAAATsCAAAAATwCADoAIQg1QAAAAAE2QAAAAAQ3QAAAAAQ4QAAAAAE5QAAAAAE6QAAAAAE7QAAAAAE8QAA7ACEOBQAAPQAgGAAAPgAgGQAAPgAgNQEAAAABNgEAAAAFNwEAAAAFOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEAPAAhPQEAAAABPgEAAAABPwEAAAABCDUCAAAAATYCAAAABTcCAAAABTgCAAAAATkCAAAAAToCAAAAATsCAAAAATwCAD0AIQs1AQAAAAE2AQAAAAU3AQAAAAU4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQA-ACE9AQAAAAE-AQAAAAE_AQAAAAEOBQAAOgAgGAAAQAAgGQAAQAAgNQEAAAABNgEAAAAENwEAAAAEOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEAPwAhPQEAAAABPgEAAAABPwEAAAABCzUBAAAAATYBAAAABDcBAAAABDgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBAEAAIT0BAAAAAT4BAAAAAT8BAAAAAQwsAABBADAtAAAcABAuAABBADAvAQA2ACFAAQA2ACFBAQA2ACFCAQA2ACFDIABCACFEAQA3ACFFAQA3ACFGAQA3ACFHQAA4ACEFBQAAOgAgGAAARAAgGQAARAAgNSAAAAABPCAAQwAhBQUAADoAIBgAAEQAIBkAAEQAIDUgAAAAATwgAEMAIQI1IAAAAAE8IABEACENBAAASgAgLAAARQAwLQAACQAQLgAARQAwLwEARgAhQAEARgAhQQEARgAhQgEARgAhQyAARwAhRAEASAAhRQEASAAhRgEASAAhR0AASQAhCzUBAAAAATYBAAAABDcBAAAABDgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBAEAAIT0BAAAAAT4BAAAAAT8BAAAAAQI1IAAAAAE8IABEACELNQEAAAABNgEAAAAFNwEAAAAFOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEAPgAhPQEAAAABPgEAAAABPwEAAAABCDVAAAAAATZAAAAABDdAAAAABDhAAAAAATlAAAAAATpAAAAAATtAAAAAATxAADsAIQNIAAADACBJAAADACBKAAADACAKAwAATAAgLAAASwAwLQAAAwAQLgAASwAwLwEARgAhMAEARgAhMQEASAAhMgEARgAhM0AASQAhNEAASQAhDwQAAEoAICwAAEUAMC0AAAkAEC4AAEUAMC8BAEYAIUABAEYAIUEBAEYAIUIBAEYAIUMgAEcAIUQBAEgAIUUBAEgAIUYBAEgAIUdAAEkAIUsAAAkAIEwAAAkAIAAAAAABUAEAAAABAVABAAAAAQFQQAAAAAEFEgAAawAgEwAAbgAgTQAAbAAgTgAAbQAgUwAAAQAgAxIAAGsAIE0AAGwAIFMAAAEAIAAAAAFQIAAAAAELEgAAWwAwEwAAYAAwTQAAXAAwTgAAXQAwTwAAXgAgUAAAXwAwUQAAXwAwUgAAXwAwUwAAXwAwVAAAYQAwVQAAYgAwBS8BAAAAATABAAAAATEBAAAAATNAAAAAATRAAAAAAQIAAAAFACASAABmACADAAAABQAgEgAAZgAgEwAAZQAgAQsAAGoAMAoDAABMACAsAABLADAtAAADABAuAABLADAvAQAAAAEwAQBGACExAQBIACEyAQBGACEzQABJACE0QABJACECAAAABQAgCwAAZQAgAgAAAGMAIAsAAGQAIAksAABiADAtAABjABAuAABiADAvAQBGACEwAQBGACExAQBIACEyAQBGACEzQABJACE0QABJACEJLAAAYgAwLQAAYwAQLgAAYgAwLwEARgAhMAEARgAhMQEASAAhMgEARgAhM0AASQAhNEAASQAhBS8BAFEAITABAFEAITEBAFIAITNAAFMAITRAAFMAIQUvAQBRACEwAQBRACExAQBSACEzQABTACE0QABTACEFLwEAAAABMAEAAAABMQEAAAABM0AAAAABNEAAAAABBBIAAFsAME0AAFwAME8AAF4AIFMAAF8AMAAEBAAAaAAgRAAATQAgRQAATQAgRgAATQAgBS8BAAAAATABAAAAATEBAAAAATNAAAAAATRAAAAAAQkvAQAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDIAAAAAFEAQAAAAFFAQAAAAFGAQAAAAFHQAAAAAECAAAAAQAgEgAAawAgAwAAAAkAIBIAAGsAIBMAAG8AIAsAAAAJACALAABvACAvAQBRACFAAQBRACFBAQBRACFCAQBRACFDIABZACFEAQBSACFFAQBSACFGAQBSACFHQABTACEJLwEAUQAhQAEAUQAhQQEAUQAhQgEAUQAhQyAAWQAhRAEAUgAhRQEAUgAhRgEAUgAhR0AAUwAhAgQGAgUAAwEDAAEBBAcAAAAAAwUACBgACRkACgAAAAMFAAgYAAkZAAoBAwABAQMAAQMFAA8YABAZABEAAAADBQAPGAAQGQARBgIBBwgBCAsBCQwBCg0BDA8BDREEDhIFDxQBEBYEERcGFBgBFRkBFhoEGh0HGx4LHB8CHSACHiECHyICICMCISUCIicEIygMJCoCJSwEJi0NJy4CKC8CKTAEKjMOKzQS"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map