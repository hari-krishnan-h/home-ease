package com.homeease.homeease.dsa.algorithm;

import java.util.Arrays;

public final class SortAlgorithms {
    private SortAlgorithms() {}

    public static long[] mergeSort(long[] input) {
        if (input.length < 2) return Arrays.copyOf(input, input.length);
        int middle = input.length / 2;
        long[] left = mergeSort(Arrays.copyOfRange(input, 0, middle));
        long[] right = mergeSort(Arrays.copyOfRange(input, middle, input.length));
        long[] merged = new long[input.length];
        int leftIndex = 0, rightIndex = 0, outputIndex = 0;
        while (leftIndex < left.length && rightIndex < right.length) {
            merged[outputIndex++] = left[leftIndex] <= right[rightIndex]
                    ? left[leftIndex++] : right[rightIndex++];
        }
        while (leftIndex < left.length) merged[outputIndex++] = left[leftIndex++];
        while (rightIndex < right.length) merged[outputIndex++] = right[rightIndex++];
        return merged;
    }

    public static long[] quickSort(long[] input) {
        long[] sorted = Arrays.copyOf(input, input.length);
        quickSort(sorted, 0, sorted.length - 1);
        return sorted;
    }

    private static void quickSort(long[] values, int low, int high) {
        if (low >= high) return;
        int pivotIndex = partition(values, low, high);
        quickSort(values, low, pivotIndex - 1);
        quickSort(values, pivotIndex + 1, high);
    }

    private static int partition(long[] values, int low, int high) {
        long pivot = values[high];
        int smaller = low;
        for (int current = low; current < high; current++) {
            if (values[current] <= pivot) {
                swap(values, smaller, current);
                smaller++;
            }
        }
        swap(values, smaller, high);
        return smaller;
    }

    private static void swap(long[] values, int first, int second) {
        long temp = values[first];
        values[first] = values[second];
        values[second] = temp;
    }
}
