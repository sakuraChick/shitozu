class UserAlreadyExistException(Exception):
    def __init__(self, *args: object):
        super().__init__()
    
