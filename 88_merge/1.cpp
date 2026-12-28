class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        // 创建一个临时容器来存放排序后的结果
        vector<int> temp(m + n);
        
        int i = 0; // nums1 的当前指针
        int j = 0; // nums2 的当前指针
        int k = 0; // temp 的当前指针
        
        // 1. 当两个数组都还有元素时，比较并合并
        while (i < m && j < n) {
            if (nums1[i] <= nums2[j]) {
                temp[k++] = nums1[i++];
            } else {
                temp[k++] = nums2[j++];
            }
        }
        
        // 2. 如果 nums1 还有剩余，全部放入 temp
        while (i < m) {
            temp[k++] = nums1[i++];
        }
        
        // 3. 如果 nums2 还有剩余，全部放入 temp
        while (j < n) {
            temp[k++] = nums2[j++];
        }
        
        // 4. 将排序好的 temp 复制回 nums1
        for (int p = 0; p < m + n; p++) {
            nums1[p] = temp[p];
        }
    }
};