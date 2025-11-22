Feature: Kapsamlı Hastane Yönetim Sistemi - Tüm Test Senaryoları

  Background:
    Given I am on the login page

  Scenario: TS-001 Başarılı Giriş
    When I login as "doktor@hastane.com" with password "123456"
    Then I should see "Toplam Hasta"
    And I wait for 2 seconds

  Scenario: TS-011 Hasta Bilgilerini Güncelleme
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Hastalar"
    And I wait for 1 seconds
    And I click on "Güncelle"
    Then I should see "Bilgiler Güncellendi"
    And I wait for 2 seconds

  Scenario: TS-021 Randevu Oluşturma
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Randevular"
    And I wait for 1 seconds
    And I type "2024-12-30" into "appt-date"
    And I type "09:00" into "appt-time"
    And I click on "Randevuyu Kaydet"
    Then I should see "Randevu sistemine eklenir"
    And I wait for 2 seconds

  Scenario: TS-022 Çakışan Randevu Engelleme
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Randevular"
    And I wait for 1 seconds
    And I type "2024-12-30" into "appt-date"
    And I type "09:00" into "appt-time"
    And I click on "Randevuyu Kaydet"
    And I wait for 1 seconds
    And I type "09:00" into "appt-time"
    And I click on "Randevuyu Kaydet"
    And I wait for 2 seconds

  Scenario: TS-030 Hastayı Muayene Kabul
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Poliklinik"
    And I wait for 1 seconds
    And I click on "Hastayı Al"
    Then I should see "Hasta Muayenede"
    And I wait for 2 seconds

  Scenario: TS-040 Tetkik İstemi
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Poliklinik"
    And I wait for 1 seconds
    And I click on "Hastayı Al"
    And I wait for 1 seconds
    And I click on "Tetkik İste"
    Then I should see "Tetkik laboratuvar listesine düşer"
    And I wait for 2 seconds

  Scenario: TS-041 Laboratuvar Sonuç Girişi
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Laboratuvar"
    And I wait for 1 seconds
    Then I should see "Laboratuvar İstekleri"
    And I wait for 2 seconds

  Scenario: TS-050 Fatura Oluşturma
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Muhasebe"
    And I wait for 1 seconds
    And I click on "Fatura Oluştur"
    Then I should see "Fatura başarıyla üretilir"
    And I wait for 2 seconds

  Scenario: TS-051 Sigorta Kontrolü
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Muhasebe"
    And I wait for 1 seconds
    Then I should see "SGK: 400 TL"
    And I wait for 2 seconds

  Scenario: TS-061 Stok Düşümü
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Eczane"
    And I wait for 1 seconds
    And I click on "İlaç Ver"
    Then I should see "İlaç stok adedi otomatik düşer"
    And I wait for 2 seconds

  Scenario: TS-070 Personel Ekleme
    When I login as "doktor@hastane.com" with password "123456"
    And I click on "Yönetim"
    And I wait for 1 seconds
    And I click on "Personel Ekle"
    Then I should see "Yeni personel listede görünür"
    And I wait for 2 seconds

  Scenario: TS-080 Log Kontrolü
    When I login as "doktor@hastane.com" with password "123456"
    And I wait for 1 seconds
    Then I should see "Kullanıcı giriş yaptı"
    And I wait for 2 seconds
