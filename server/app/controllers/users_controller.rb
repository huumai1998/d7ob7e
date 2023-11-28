class UsersController < ApplicationController

  before_action :set_user, only: [:edit, :update, :destroy]

  def new
    @user = User.new 
  end

  def create
    @user = User.new(user_params)
    if @user.save 
      redirect_to login_path
      flash[:notice] = "Your profile has been created!"
    else
      render :new
    end
  end

  def profile 
  end

  def edit
    if !logged_in? || !@user
      redirect_to root_path
    end
  end

  def update
    if @user 
      @user.update(edit_params)

      if @user.errors.any?
        render :edit
      else
        redirect_to profile_path
      end
    end
  end

  def destroy
    @user.destroy
    redirect_to root_path
  end

  private 

  def user_params
    params.require(:user).permit(:fullname, :username, :email, :phone, :password, :password_confirmation)
  end

  def edit_params
    params.require(:user).permit(:fullname, :username, :email, :phone)
  end

  def set_user 
    @user = User.find_by_id(params[:id])
  end
end