class Api::V1::UsersController < ApplicationController
  def index
    @users = User.all  
  end

  def show
  end

  def new
    @user = User.new
  end


  def create
    @user = User.new(user_params)
    if @user.save
      redirect_to @user, notice: 'User was successfully created.'
    else
      render :new
    end
  end

  def update
  end

  def destroy
  end

  private 

  def user_params
    params.require(:user).permit(:fullName, :email, :password, :address, :phone, :repassword)
  end
end
