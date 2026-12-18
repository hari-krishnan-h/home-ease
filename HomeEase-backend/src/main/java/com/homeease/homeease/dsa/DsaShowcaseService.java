package com.homeease.homeease.dsa;

import com.homeease.homeease.dsa.algorithm.SearchAlgorithms;
import com.homeease.homeease.dsa.algorithm.SortAlgorithms;
import com.homeease.homeease.dsa.structure.ServiceCategoryTree;
import com.homeease.homeease.dsa.structure.SinglyLinkedList;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.ServiceRequest;
import com.homeease.homeease.repository.ServiceCategoryRepository;
import com.homeease.homeease.repository.ServiceRequestRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Deque;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

@Service
public class DsaShowcaseService {
    private final ServiceRequestRepository requestRepository;
    private final ServiceCategoryRepository categoryRepository;

    public DsaShowcaseService(ServiceRequestRepository requestRepository,
                              ServiceCategoryRepository categoryRepository) {
        this.requestRepository = requestRepository;
        this.categoryRepository = categoryRepository;
    }

    public Map<String, Object> buildShowcase() {
        List<ServiceRequest> requests = requestRepository.findAll();
        long[] inputIds = requests.stream().mapToLong(ServiceRequest::getRequestId).toArray();
        boolean usingSampleRequests = inputIds.length == 0;
        if (usingSampleRequests) inputIds = new long[]{18, 7, 24, 12, 31, 5};

        long searchTarget = inputIds[inputIds.length - 1];
        long[] sortedIds = SortAlgorithms.mergeSort(inputIds);
        long[] mergeSorted = SortAlgorithms.mergeSort(inputIds);
        long[] quickSorted = SortAlgorithms.quickSort(inputIds);

        Map<String, List<Long>> requestsByCategory = new HashMap<>();
        for (ServiceRequest request : requests) {
            requestsByCategory.computeIfAbsent(request.getServiceCategory(), ignored -> new ArrayList<>())
                    .add(request.getRequestId());
        }
        if (requestsByCategory.isEmpty()) {
            requestsByCategory.put("Plumbing", List.of(101L, 104L));
            requestsByCategory.put("Electrical", List.of(102L));
            requestsByCategory.put("Cleaning", List.of(103L));
        }

        SinglyLinkedList<Long> serviceHistory = new SinglyLinkedList<>();
        for (long id : sortedIds) serviceHistory.addLast(id);

        Deque<String> statusStack = new ArrayDeque<>();
        statusStack.push("PENDING");
        statusStack.push("ACCEPTED");
        statusStack.push("IN_PROGRESS");
        String stackTop = statusStack.peek();
        String poppedStatus = statusStack.pop();

        Deque<Long> pendingQueue = new ArrayDeque<>();
        requests.stream().filter(request -> request.getStatus() == RequestStatus.PENDING)
                .sorted(Comparator.comparing(ServiceRequest::getPreferredDate)
                        .thenComparing(ServiceRequest::getPreferredTime))
                .map(ServiceRequest::getRequestId).forEach(pendingQueue::offer);
        if (pendingQueue.isEmpty() && requests.isEmpty()) {
            pendingQueue.offer(201L);
            pendingQueue.offer(202L);
            pendingQueue.offer(203L);
        }
        List<Long> queueBeforeProcessing = new ArrayList<>(pendingQueue);
        Long nextPendingRequest = pendingQueue.poll();

        List<String> categoryNames = categoryRepository.findAll().stream()
                .map(category -> category.getName()).sorted(String.CASE_INSENSITIVE_ORDER).toList();
        if (categoryNames.isEmpty()) categoryNames = List.of("Plumbing", "Electrical", "AC repair", "Cleaning");
        ServiceCategoryTree categoryTree = new ServiceCategoryTree();
        categoryNames.forEach(categoryTree::insert);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("dataSource", usingSampleRequests
                ? "No bookings yet; sample IDs are used for the algorithm examples."
                : "Examples use service request IDs and categories currently in HomeEase.");
        result.put("searching", Map.of(
                "requestIds", Arrays.stream(inputIds).boxed().toList(),
                "targetRequestId", searchTarget,
                "linearSearchIndex", SearchAlgorithms.linearSearch(inputIds, searchTarget),
                "linearSearchComplexity", "O(n) time, O(1) extra space",
                "sortedRequestIds", Arrays.stream(sortedIds).boxed().toList(),
                "binarySearchIndex", SearchAlgorithms.binarySearch(sortedIds, searchTarget),
                "binarySearchComplexity", "O(log n) time, O(1) extra space; input must be sorted"
        ));
        result.put("sorting", Map.of(
                "input", Arrays.stream(inputIds).boxed().toList(),
                "mergeSort", Arrays.stream(mergeSorted).boxed().toList(),
                "mergeSortComplexity", "O(n log n) time, O(n) extra space",
                "quickSort", Arrays.stream(quickSorted).boxed().toList(),
                "quickSortComplexity", "O(n log n) average time, O(n^2) worst time"
        ));
        result.put("hashing", Map.of(
                "requestIdsByCategory", new TreeMap<>(requestsByCategory),
                "averageLookupComplexity", "O(1) average for HashMap get/put"
        ));
        result.put("linkedList", Map.of(
                "serviceHistoryRequestIds", serviceHistory.toList(),
                "containsSearchTarget", serviceHistory.contains(searchTarget),
                "appendComplexity", "O(1) with a tail reference; search is O(n)"
        ));
        result.put("stack", Map.of(
                "statusUpdatesPushed", List.of("PENDING", "ACCEPTED", "IN_PROGRESS"),
                "topBeforePop", stackTop,
                "poppedLastUpdate", poppedStatus,
                "pushPopComplexity", "O(1)"
        ));
        result.put("queue", Map.of(
                "pendingRequestIdsBeforeProcessing", queueBeforeProcessing,
                "nextRequestProcessedFIFO", nextPendingRequest == null ? "No pending requests" : nextPendingRequest,
                "offerPollComplexity", "O(1) amortized with ArrayDeque"
        ));
        result.put("tree", Map.of(
                "serviceCategoriesInOrder", categoryTree.inOrder(),
                "containsPlumbing", categoryTree.contains("Plumbing"),
                "treeHeight", categoryTree.height(),
                "insertSearchComplexity", "O(h); average O(log n) if balanced, worst O(n)"
        ));
        result.put("recursion", Map.of(
                "recursiveTreeHeight", categoryTree.height(),
                "recursiveTreeSearchFoundPlumbing", categoryTree.contains("Plumbing"),
                "treeRecursionComplexity", "O(n) time, O(h) call stack"
        ));
        return result;
    }
}
