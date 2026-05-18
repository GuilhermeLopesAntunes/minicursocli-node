#!/usr/bin/env node

import { router } from "../src/router.js";
import logger from "../src/logger.js";
logger.info(process.argv.slice(2))

router(process.argv.slice(2))