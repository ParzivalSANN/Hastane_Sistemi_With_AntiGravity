class CreatePatients < ActiveRecord::Migration[7.1]
  def change
    create_table :patients do |t|
      t.string :first_name
      t.string :last_name
      t.string :identity_number
      t.date :date_of_birth
      t.string :phone

      t.timestamps
    end
  end
end
