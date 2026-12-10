//fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
export {
    supprimerCafe,
    unanime,
    median
} from './rulesFunctions'
// export { default as Session } from './core/Session'
// export { default as Vote } from './core/Vote'

//EXEMPLE DOXYGEN

/*
"""
@file
@brief Description of the module/file.

Detailed description of the module/file goes here.
"""

class MyClass:
    """
    @class MyClass
    @brief Description of the class.

    Detailed description of the class goes here.
    """

    def __init__(self, param1, param2):
        """
        @brief Constructor of MyClass.

        @param param1: Description of the first parameter.
        @param param2: Description of the second parameter.
        """
        self.param1 = param1
        self.param2 = param2

    def my_method(self, arg1, arg2):
        """
        @brief Description of the method.

        Detailed description of the method goes here.

        @param arg1: Description of the first argument.
        @param arg2: Description of the second argument.

        @return: Description of the return value. 
        """
        # Implementation of the method
        pass
*/