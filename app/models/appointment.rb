class Appointment < ApplicationRecord
  belongs_to :doctor
  belongs_to :patient

  validates :appointment_time, presence: true
  validates :status, inclusion: { in: %w[pending confirmed cancelled completed] }

  scope :upcoming, -> { where('appointment_time > ?', Time.current) }
end
