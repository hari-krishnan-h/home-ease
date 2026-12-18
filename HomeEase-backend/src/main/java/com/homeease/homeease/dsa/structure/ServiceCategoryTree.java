package com.homeease.homeease.dsa.structure;

import java.util.ArrayList;
import java.util.List;

public final class ServiceCategoryTree {
    private Node root;

    public void insert(String value) { root = insert(root, value); }

    private Node insert(Node node, String value) {
        if (node == null) return new Node(value);
        int comparison = value.compareToIgnoreCase(node.value);
        if (comparison < 0) node.left = insert(node.left, value);
        else if (comparison > 0) node.right = insert(node.right, value);
        return node;
    }

    public boolean contains(String value) { return contains(root, value); }

    private boolean contains(Node node, String value) {
        if (node == null) return false;
        int comparison = value.compareToIgnoreCase(node.value);
        if (comparison == 0) return true;
        return contains(comparison < 0 ? node.left : node.right, value);
    }

    public List<String> inOrder() {
        List<String> values = new ArrayList<>();
        inOrder(root, values);
        return values;
    }

    private void inOrder(Node node, List<String> values) {
        if (node == null) return;
        inOrder(node.left, values);
        values.add(node.value);
        inOrder(node.right, values);
    }

    public int height() { return height(root); }

    private int height(Node node) {
        if (node == null) return 0;
        return 1 + Math.max(height(node.left), height(node.right));
    }

    private static final class Node {
        private final String value;
        private Node left;
        private Node right;
        private Node(String value) { this.value = value; }
    }
}
