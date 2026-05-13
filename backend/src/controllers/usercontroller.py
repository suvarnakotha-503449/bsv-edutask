from src.controllers.controller import Controller
from src.util.dao import DAO

import re
emailValidator = re.compile(r'.*@.*')

class UserController(Controller):
    def __init__(self, dao: DAO):
        super().__init__(dao=dao)

    def get_user_by_email(self, email: str):
        """
        parameters:
            email: an email address string 

        returns:
            user: the user object associated to that email address (if multiple users are associated to that email then return the 1st one)
            None: if there is no user associated to that email

        raises:
            ValueError: in case the email parameter is not valid
            Exception: If any database operation fails
        """

        if not re.fullmatch(emailValidator, email):
            raise ValueError('Error: invalid email address')

        try:
            users = self.dao.find({'email': email})
            if len(users) == 1:
                return users[0]
            else:
                print(f'Error: more than one user found with mail {email}')
                return users[0]
        except Exception as e:
            raise

    def update(self, id, data):
        try:
            update_result = super().update(id=id, data={'$set': data})
            return update_result
        except Exception as e:
            raise