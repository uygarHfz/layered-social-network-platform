package com.proje.sosyal_ag.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.Report;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {

    List<Report> findByReportedPost(Post post);
    List<com.proje.sosyal_ag.model.Report> findByReportedPostIn(List<com.proje.sosyal_ag.model.Post> posts);
    List<com.proje.sosyal_ag.model.Report> findByReportedUser(com.proje.sosyal_ag.model.User user);
}