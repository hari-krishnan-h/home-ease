package com.homeease.homeease.dsa.algorithm;

public final class SearchAlgorithms {
    private SearchAlgorithms() {}

    public static int linearSearch(long[] values, long target) {
        for (int index = 0; index < values.length; index++) {
            if (values[index] == target) return index;
        }
        return -1;
    }

    /** The input must already be sorted. */
    public static int binarySearch(long[] sortedValues, long target) {
        int left = 0;
        int right = sortedValues.length - 1;
        while (left <= right) {
            int middle = left + (right - left) / 2;
            if (sortedValues[middle] == target) return middle;
            if (sortedValues[middle] < target) left = middle + 1;
            else right = middle - 1;
        }
        return -1;
    }
}
