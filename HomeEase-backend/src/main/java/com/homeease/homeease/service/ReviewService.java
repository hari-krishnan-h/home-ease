package com.homeease.homeease.service;

import com.homeease.homeease.dto.ReviewRequestDTO;
import com.homeease.homeease.dto.ReviewResponseDTO;
import com.homeease.homeease.entity.Customer;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.Review;
import com.homeease.homeease.entity.ServiceRequest;
import com.homeease.homeease.entity.Technician;
import com.homeease.homeease.repository.CustomerRepository;
import com.homeease.homeease.repository.ReviewRepository;
import com.homeease.homeease.repository.ServiceRequestRepository;
import com.homeease.homeease.repository.TechnicianRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final CustomerRepository customerRepository;
    private final TechnicianRepository technicianRepository;
    private final ServiceRequestRepository serviceRequestRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            CustomerRepository customerRepository,
            TechnicianRepository technicianRepository,
            ServiceRequestRepository serviceRequestRepository) {

        this.reviewRepository = reviewRepository;
        this.customerRepository = customerRepository;
        this.technicianRepository = technicianRepository;
        this.serviceRequestRepository = serviceRequestRepository;
    }

    public ReviewResponseDTO createReview(
            ReviewRequestDTO request) {

        Customer customer =
                customerRepository.findById(
                        request.getCustomerId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Customer not found"
                        )
                );

        ServiceRequest serviceRequest =
                serviceRequestRepository.findById(
                        request.getServiceRequestId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Service request not found"
                        )
                );

        if (serviceRequest.getTechnician() == null) {
            throw new RuntimeException(
                    "No technician is assigned to this service request"
            );
        }

        if (!serviceRequest.getCustomer()
                .getCustomerId()
                .equals(request.getCustomerId())) {

            throw new RuntimeException(
                    "This service request does not belong to the customer"
            );
        }

        if (serviceRequest.getStatus() != RequestStatus.COMPLETED && serviceRequest.getStatus() != RequestStatus.PAID) {

            throw new RuntimeException(
                    "You can review the service only after it is completed"
            );
        }

        if (reviewRepository
                .existsByServiceRequestRequestId(
                        request.getServiceRequestId()
                )) {

            throw new RuntimeException(
                    "This service request has already been reviewed"
            );
        }

        Technician technician =
                serviceRequest.getTechnician();

        Review review = new Review();

        review.setCustomer(customer);
        review.setTechnician(technician);
        review.setServiceRequest(serviceRequest);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setCreatedAt(LocalDateTime.now());

        Review savedReview =
                reviewRepository.save(review);

        return convertToResponseDTO(savedReview);
    }

    public List<ReviewResponseDTO> getCustomerReviews(
            Long customerId) {

        List<Review> reviews =
                reviewRepository.findByCustomerCustomerId(
                        customerId
                );

        return reviews.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    public List<ReviewResponseDTO> getTechnicianReviews(
            Long technicianId) {

        List<Review> reviews =
                reviewRepository.findByTechnicianTechnicianId(
                        technicianId
                );

        return reviews.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    public ReviewResponseDTO getReviewByServiceRequest(
            Long requestId) {

        Review review =
                reviewRepository
                        .findByServiceRequestRequestId(requestId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Review not found"
                                )
                        );

        return convertToResponseDTO(review);
    }

    private ReviewResponseDTO convertToResponseDTO(
            Review review) {

        ReviewResponseDTO response =
                new ReviewResponseDTO();

        response.setReviewId(
                review.getReviewId()
        );

        response.setCustomerId(
                review.getCustomer().getCustomerId()
        );

        response.setCustomerName(
                review.getCustomer().getName()
        );

        response.setTechnicianId(
                review.getTechnician().getTechnicianId()
        );

        response.setTechnicianName(
                review.getTechnician().getName()
        );

        response.setServiceRequestId(
                review.getServiceRequest()
                        .getRequestId()
        );

        response.setRating(
                review.getRating()
        );

        response.setComment(
                review.getComment()
        );

        response.setCreatedAt(
                review.getCreatedAt()
        );

        return response;
    }
}
