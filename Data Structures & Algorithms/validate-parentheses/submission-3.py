class Solution:
    def isValid(self, s: str) -> bool:
        b_map = { '{': '}', '[': ']', '(': ')' }
        stack = []

        for char in s:
            if b_map.get(char):
                stack.append(b_map.get(char))
            elif len(stack) and stack[-1] == char:
                stack.pop()
            else:
                return False
        return len(stack) == 0                
        