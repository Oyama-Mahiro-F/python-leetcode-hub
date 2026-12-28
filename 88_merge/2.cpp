class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        int i = m - 1;      // 指向 nums1 有效数据的末尾
        int j = n - 1;      // 指向 nums2 的末尾
        int k = m + n - 1;  // 指向 nums1 的物理最末尾（填坑的位置）
        
        // 只要两个数组里都有数据，就进行比较
        while (i >= 0 && j >= 0) {
            // 谁大，谁就放到最后面 (位置 k)
            if (nums1[i] > nums2[j]) {
                nums1[k] = nums1[i];
                i--;
            } else {
                nums1[k] = nums2[j];
                j--;
            }
            k--; // 填好一个位置，k 向前移动
        }
        
        // 如果 nums2 还有剩余的数据，直接填入 nums1 前面
        // 注意：我们不需要处理 nums1 的剩余数据，因为它们本身就在原位
        while (j >= 0) {
            nums1[k] = nums2[j];
            j--;
            k--;
        }
    }
};