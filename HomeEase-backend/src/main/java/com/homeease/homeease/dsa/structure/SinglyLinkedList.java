package com.homeease.homeease.dsa.structure;

import java.util.ArrayList;
import java.util.List;

public final class SinglyLinkedList<T> {
    private Node<T> head;
    private Node<T> tail;
    private int size;

    public void addLast(T value) {
        Node<T> node = new Node<>(value);
        if (head == null) head = node;
        else tail.next = node;
        tail = node;
        size++;
    }

    public boolean contains(T value) {
        for (Node<T> current = head; current != null; current = current.next) {
            if (java.util.Objects.equals(current.value, value)) return true;
        }
        return false;
    }

    public List<T> toList() {
        List<T> values = new ArrayList<>(size);
        for (Node<T> current = head; current != null; current = current.next) values.add(current.value);
        return values;
    }

    public int size() { return size; }

    private static final class Node<T> {
        private final T value;
        private Node<T> next;
        private Node(T value) { this.value = value; }
    }
}
