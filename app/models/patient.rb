class Patient < ApplicationRecord
  has_many :appointments, dependent: :destroy
  has_many :doctors, through: :appointments
  has_many :medical_records, dependent: :destroy

  validates :first_name, :last_name, :identity_number, presence: true
  validates :identity_number, uniqueness: true

  def full_name
    "#{first_name} #{last_name}"
  end
end
