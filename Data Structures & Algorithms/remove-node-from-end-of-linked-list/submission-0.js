/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        console.log(head, n)
        let holder = {}
        let curr = head
        let counter = 1
        while (curr) {
            holder[counter] = curr
            curr = curr.next

            counter ++
        }
        // let sub = n-1
        if (n >= counter -1) {
            return head.next
        }
        let prev_node = holder[counter - n - 1]
        // console.log(holder)
        console.log("prev_node: ", prev_node)
        let next_node = prev_node.next.next
        prev_node.next = next_node
        console.log("prev_node: ", prev_node)
        return head

    }
}
