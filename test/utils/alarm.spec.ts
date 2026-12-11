import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { aws_cloudwatch as cw } from 'aws-cdk-lib';

import { getComparisonOperator, getTreatMissingData } from '../../src/utils/alarm';

const { ComparisonOperator, TreatMissingData } = cw;

describe('alarm', () => {
  describe('comparison operator', () => {
    test('defaults to >= when missing or unknown', () => {
      assert.equal(getComparisonOperator(), ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD);
      assert.equal(getComparisonOperator(''), ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD);
      assert.equal(getComparisonOperator('foo'), ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD);
    });

    test('accepts every documented type', () => {
      const cases: [string, cw.ComparisonOperator][] = [
        ['GREATER_THAN_OR_EQUAL_TO_THRESHOLD', ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD],
        ['>=', ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD],
        ['gte', ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD],
        ['GREATER_THAN_THRESHOLD', ComparisonOperator.GREATER_THAN_THRESHOLD],
        ['>', ComparisonOperator.GREATER_THAN_THRESHOLD],
        ['gt', ComparisonOperator.GREATER_THAN_THRESHOLD],
        ['LESS_THAN_THRESHOLD', ComparisonOperator.LESS_THAN_THRESHOLD],
        ['<', ComparisonOperator.LESS_THAN_THRESHOLD],
        ['lt', ComparisonOperator.LESS_THAN_THRESHOLD],
        ['LESS_THAN_OR_EQUAL_TO_THRESHOLD', ComparisonOperator.LESS_THAN_OR_EQUAL_TO_THRESHOLD],
        ['<=', ComparisonOperator.LESS_THAN_OR_EQUAL_TO_THRESHOLD],
        ['lte', ComparisonOperator.LESS_THAN_OR_EQUAL_TO_THRESHOLD],
        ['GREATER_THAN_UPPER_THRESHOLD', ComparisonOperator.GREATER_THAN_UPPER_THRESHOLD],
        ['LESS_THAN_LOWER_OR_GREATER_THAN_UPPER_THRESHOLD', ComparisonOperator.LESS_THAN_LOWER_OR_GREATER_THAN_UPPER_THRESHOLD],
        ['LESS_THAN_LOWER_THRESHOLD', ComparisonOperator.LESS_THAN_LOWER_THRESHOLD],
      ];

      for (const [input, expected] of cases) {
        assert.equal(getComparisonOperator(input), expected);
      }
    });

    test('is case-insensitive', () => {
      assert.equal(getComparisonOperator('less_than_threshold'), ComparisonOperator.LESS_THAN_THRESHOLD);
      assert.equal(getComparisonOperator('LT'), ComparisonOperator.LESS_THAN_THRESHOLD);
      assert.equal(getComparisonOperator('Gt'), ComparisonOperator.GREATER_THAN_THRESHOLD);
    });
  });

  describe('treat missing data', () => {
    test('defaults to NOT_BREACHING when missing or unknown', () => {
      assert.equal(getTreatMissingData(), TreatMissingData.NOT_BREACHING);
      assert.equal(getTreatMissingData('foo'), TreatMissingData.NOT_BREACHING);
    });

    test('accepts every documented value and is case-insensitive', () => {
      assert.equal(getTreatMissingData('BREACHING'), TreatMissingData.BREACHING);
      assert.equal(getTreatMissingData('not_breaching'), TreatMissingData.NOT_BREACHING);
      assert.equal(getTreatMissingData('Ignore'), TreatMissingData.IGNORE);
      assert.equal(getTreatMissingData('missing'), TreatMissingData.MISSING);
    });
  });
});
