class Doctor < ApplicationRecord
  belongs_to :department
  has_many :appointments, dependent: :destroy
  has_many :patients, through: :appointments
  has_many :medical_records

  validates :first_name, :last_name, presence: true
  
  def full_name
    "#{first_name} #{last_name}"
  end
end
