import { test as test0 } from '../fixture/demo-fixture';
import { test as test1 } from '../fixture/demo-fixture-01'
import { mergeTests } from '@playwright/test';

export const test = mergeTests(test0, test1)