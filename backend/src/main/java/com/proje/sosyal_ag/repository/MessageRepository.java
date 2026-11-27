package com.proje.sosyal_ag.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proje.sosyal_ag.model.Message;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    // 1. İki kişi arasındaki tüm sohbet geçmişini çeker (WhatsApp Sohbet İçi)
    List<Message> findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderBySentAtAsc(
            Long senderId1, Long receiverId1, Long senderId2, Long receiverId2);

    // 2. YENİ EKLENEN: Gelen Kutusu (WhatsApp Ana Ekran) için kişinin dahil olduğu tüm mesajları tersten çeker
    List<Message> findBySenderIdOrReceiverIdOrderBySentAtDesc(Long senderId, Long receiverId);
}