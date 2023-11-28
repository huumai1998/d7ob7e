class User < ApplicationRecord
    validates :fullName, presence: true
    validates :email, presence: true, uniqueness: true
    validates :password, presence: true
    validates :address, presence: true
    validates :phone, presence: true
    validates :repassword, presence: true
  end