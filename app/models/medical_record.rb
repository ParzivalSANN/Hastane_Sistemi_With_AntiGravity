class MedicalRecord < ApplicationRecord
  belongs_to :patient
  belongs_to :doctor

  validates :diagnosis, :visit_date, presence: true
end
