class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        # print(nums)
        # cart = []
        # for num in nums:
        #     print(num)
        #     if num in cart:
        #         return num
        #     else:
        #         cart.append(num)
        container = set()
        for num in nums:
            if num in container:
                return num
            container.add(num)

