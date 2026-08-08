const fs = require('fs');

const activities = [
  { line: 41, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOUCn5fiz-Iz8ekVMkh3xrKDt2L5abPsOn7XnlbCJaZu2VwV8YpKJErEfISNrDkKAyGYaGUgOmkoKS23NcM1EQ9eUCCcqtQnCn3ACOkQKjrXy_C4P7qAjtJdBJjo_AnbpGGVOIjpGnke97XAU6DK57QKnLhgBYzPBn9r-PeO2yqd8Xt_xXOQSFMUdyYZTUIUEjPGHdlMfblPQXS8hfAK5FWFxHHYdk9xHBi0P0s-YziHgjUvwLPHAnj6Cu6__2cZOCpg' },
  { line: 51, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMnhEyHxl5caylyCcK8-DaAMlH1y5Qj31qz_4hgOkNCC_E4Vrxq-ehNZnWfIY4045_QObz_58pzzJvz85uNHGIsqly0fcpEUqNM9wrs5oo5l_ThBqHY_9xUxAVpRoGbttg6OjgpPoPtP2dui59sC566PvVoYdGMIRSvxV1N4nz2KHaUQm7jOKpDf9U5KzFyZkyZSW2cgNHv5trmnM1_ZATH3dZoe8J85isicI1ApKwk1_1Lu52pdg0U2NarSk83LjXNw' },
  { line: 71, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx8vgfUDcpKrmcyZC7tc4ngvKLkAcx2AIZcNK69WYqbfNoX4xLVNooa8qsNe5CMBMqvGtrXP7DO95bJvUBuvcimmBKoi21bZly223MkjQ501Zp9ERbDAChJE4Q7qSUA4Ye0UHLDYiD3iGyNKgE3ai0yEIF5yIdDJIds-F1l54OM6miGnpNeCBr_HsdMyTLSvAcPvOZqlMdugOr3eTMEZzyg9QBlsMi1WNz1CJksc2GLwByhxTRZH2IlTnQ5pIw3kQOmw' },
  { line: 107, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrHkROq1sLDL_qBLMyQjJhekY57K24M3MjBpixT69bNCK6J5uvdKwr4URrVGVJt-CPfPb0Gt1u87h5ChMondxQRT_Z2GdAJbAp6ylEPmtGtbyHFDdqNGPn7tcEIYz6XQa1TE1IagzvNrnhJvyOzv5wKzBZlB7GaLoAIvD3J-tT6DTsqoWKpiGvUoiH9dlqip5Ag0oDWAKoTk3pgSWnBBMcgEboIaE-hb8xvxZ9n8zBLxdh9Tek8LoAzqwurb7z6to_QA' },
  { line: 170, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWAic3UqngsdvOaAJW1Qb2pGOwW8LsDxZuVRqo0trtFkeo-fJ4cO8n1rOu7Ncqj-fDwBExP2vz52JiaoS7YAC4jjEJ3S8KicbQURvkFZOD7ZDh7qJ37EHKkCKY3S2vn7mbbGGICDTejK_DFgwgr5c8Nopx8YK1SUxc7qGsRhzTcXHi_3PoF1sJjeug8X4DtC5NtK4WdJrM4YQDWRwWDoT6F3D4F3z9HTRdr_KBt0XCN2OYQX8_B4Ug414oWkIPIJt3zA' },
  { line: 194, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmntfXou1xP857hCNj2hB3APQmm4rfyciFKP93NVDAYxC7ovQOV0fwUrxOr_7-TCG86-O5SSsqWrZEHrFDFceA9c_elzvQ277nk2XAKpatlIe0lFf-tRV3shT6XzVuC-GrO3M1_AEIZuZNLxQI5AJld6kWry7hyzlhgjd6DCmHEYdRQqk1Kkg1cXrn7VGIsJHuZ4oW4gjyhxmZPLNToc85onzuOX8VbzOAE59oRzvKqVO5DZVUmak9rSpqOK3zqgmu7Q' },
  { line: 197, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcmVmR6yfhlWxEUa0UfqaTolgb0RrG3fsNTVYzRdfAT2QaC44hGF1Y5aQRiTx6ui5T2GJY5CSwW2GWekS5EZz3CQRy4C95zHxgyNsRBbVQxPxyf84e044xPKHMrr73eiAnm5Zs3yRFjunfaT2--AR3uoyMnAHG86MO8JGOwWsL9lnWJR-3CRR189DfSzRr8oGd3H9FHgzzPXiy-kbraUxKJcqhwm5LxRbcRsAwIL07kZeSyY2dCHaJJceZ7KRRTcATrw' },
  { line: 200, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0LrfEbdyRDz0fmDO-JOHxOFzZNyDQzMQmrBAtJvEY3tTlIG7M6GuTbDCFSfxqx6OeVu_f9GK5Oknjc-D8hNuki2ZLUKjCv5lK7fWavFft9jhznN6T7FuqHSJanygx7_OEl_RgrNZUldgzZduErRPHL4uJ65wY20AbHGHzPBSsDnoYMvd9xFfL7brhtTYf1GC_uqpt6Zhv30OkGOF5UomY7LyJSfqzxf2h2JlKqDPgWZvLI6jVErBnDdClFW2wWiJs3w' },
  { line: 203, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8sfGAD_zninU81p-eg6aTvXl0Uz8Dpm7qrqwe4lgRxnWHuhs__XD4Bw7d0n87v2O3wdF6PcWt9JsR2DasjJj_SxgDrFIo-crckfXXy_vWbectDlGm7_GFuF8yYl4vbpYZt-FB4exoSHWkNN_AzVWjXdefdTyqg21Du6byc0fT7AMk-t0YWY7ClDWLHYNjbUw9OeYEJDUoTTEl-mYNqhPlSrKjD2peSkIcYrMdClE1uG-PqvSZ2-Gt' },
  { line: 206, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxvAXy7zv9PUwN2om5CWX0WWsX0tUbfQtuBEqAa9y84Xk0u--iO8YuFKnzxzuKxgIRSt8qh32WkMp3xGzylDmHm224hCQ2utlo61vUeiex_06L9oKDtOnpNWJz-Rn0vpGgKd9axhu1fOaTmEVaRbyx3X5ZM1551hwUnQ-II3XLLCuC8tWcobcrwwToDXsjzUeHRziEk6vnSqwJYcwX3Op_kmWQe3xEMYRzROK_KlPnXFnGDRfYab3I' },
  { line: 209, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkHpGMW0PcdHc0_dm1oqQPg9S5PrQCzZ8fh1HsICjsTtA4qcCmRxRd7Qu5dedj15wlHDX3acZ0373HlZnlOm1gGWrz2sFkzMeTJH4d7GgkAt27p-7kNXDPYXmVmXDiFQPJ6LbV10AKd4bSrlpxVdXr7V2pqco6G5m_0JdTxOyNhf_yA7g7VdTAho6TGsuGo4TjUtOpG9LfOY81fY0t1bbseut0_tjA8QJA_eFJB7duYW-sN-2ctQLfytIStRU2LfFiiA' },
  { line: 212, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFE2-4DN2HJl-4o41QAcuONWCuLORcB9_XvtNPVkPJY_VJuB7xb4h5yPiQk7HYf2hP12iLGgQWKElGbAPcipQOrXBahaVu3Kym566h860-xde6pgDXQaw1sxdVsrmy__9WuQ46UohA8RpU4bSeibAGuqeRwMCojPegYunrXnUc2uulDAyiACAJK8f6G6kNzAkJnF9WAqcTFvnBbFa4P-jowISvT06nqhNNv8sGh_pbd3-3brKSqwT2' }
];

const home = [
  { line: 19, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBec30tj13RUkBs7Xt7vtmPsXUynnaDL725lQT0vw53B85YmilYsVI8vE8APdgeIJN4rGAAezsozDKlFuieDzJXqsOuXpZuboQHMaJ-9Yp4otwEzlYpp4KzfYROfAs6H3qhGVSidZvn490BF89LKTJABjeeZQO6gRa2oVgRG1UqL5BeNJJEK_amRfXYbd4pRRp8JxvJlU5jvYzZQQpGYze-3iZZwZp_uvGljeI4WcNlXwgOP0oz3pofEHIp0F_mOveULw' },
  { line: 93, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7PwYG2LpJ-WsN44VSOxumEhZLJUxxQdLWFeMsf1lo8PQYboPrUEd0pdf55jlKfYGWw-g2IQ54QKK-bnFrAPHhEvMDb9pwWZRx95i6dLpvCOf_-E-EKTTmkipazeRROYAlul_QW_PJ_Cd8zLSv6Lx2gwpDhsyljjC1NbINsociKrhk32UbNFOk17ZhpG-C-Ilf9BLHvHarR935Cz8l-5dKTV35hf8fG8piMU8wKnl6dqWmCRIAt6G-s0Q16vJyqnQRAg' },
  { line: 136, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByHQ7ykZ335ThbzyLpBQp3ZYmPcEZ-a9hazv80gijp3-RttGCcGBqnv9llbXjmyGOjACBVeDJVt861qMHes1TSBREJ1NBOOUATL-EoNIDxzPDmTU4RDQxQH4TRhRlJPY6SeM7LmRpgBSaFkQlTLSFYimgT9pgDJHpHhgiDUVt7PSuOwF7cR3ajlwOwKxs28EcZOIq4HN_qvanH4uEtbNIOY3SQEn2XnGrQtf1Tl9KEguJJ4H0byhoX' },
  { line: 146, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7NfbxV0rx0dKT86mX3Om8lb8tFcTeRe2ZOs3Je8rQ1DXHs7-9yRoPMsnkv_tgo7TVq-io0wIUIaEdIMViSw4Q7K2l2ENVB28LG72MZfMwwsA9myAIkOIHjqGRG08VzTzS8qG8RVuMt1u0r87mJMIhSDPK3g_WgjfetIqCilMrFcwJWWSDkC1RHeYFtSOhBwSJQ4gksOBpx9v8qaG9G_qEDJBiVbGLyv1DMK6iTEz3RwSadJ2PExLV' },
  { line: 156, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0fI-BZHIrsYvGPuokWKvvMjZdj6mZKAcjV0GWcqS56Gmzxbt8XljKaHtTWRn9W9n0oakk88gISWMz2lJlfIztsKhI3D3kex_gMg9cVFYORVjarN4p2i904wCu_a_wjYxSBI9DC35-XnWJhfu_gGZ570n3uhYn49dnRpHlsnKzYyFNSsxJ60te62KIkE-j8-o1hOwuTeqab6OKMbOqgtSQwSwwSp3sDXfQ9FGN0m6MjQiRuBJYaTjmRXajaHYYeWJIVA' }
];

const staff = [
  { line: 8, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtjTx62VxlguvzBRGmX6jEO6pE--AtcY7ViiVNN6fDq2lBDCESBB3DVhqC-1oX-BiWsptm6CW_V4f5ue8c0GxFbyHiZWurDSKZUGkNrKPlqy75ZTiZAoxCpKaGx8kydTy9zxv2dftZiTj3ZDQdy3lSuTDS2or_yL6529qs3aQEAtmpgt9Y80ZcR27s2dnzs6rRvgcfouhNLBKbwNtN6EIdklDW1xnBC9NFfdr0WTWxkQX2dLxToQjF' },
  { line: 29, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfa9rAZemSPm6f3aeCYzvcDpwVUUQ32xer3ZLUMc4EbQ_OiUP3_LZRkRD9XUNZ8UeKErZtyBCKsv40SRs9YnwLaxvfIaaDl_xnWNL8fhx1iTwEDFgXM2Knku5_-PSMYV19DLvk3818kPmuH4tIlWQ0zDA0u6YtR_WIsa9_YVC2kHhynj-1p-rdvKW9PbPFtaKQnWVNLBOfnTbRB-Gbx03p84QIrf1_FizwpbcySsSahse9XMSBp83CFgUWFPtT_AGiUA' },
  { line: 84, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6isy5jin51pmGubbHz8RLone1ahF-SrzAMkem4KjkNEkoWVgte8I_j_c5zE_uDIFP_tuBUDJljw9qmmj4BHHYONPzGHXQcFzQWuIY1OJR2ahyQoae_YLbsFqNy1kj4khE_whu-xhVB9-2oMcKOS7mcpLD1vwSZP7k0kkej1GhKP6Sp0w8vjwdKbFSCTReQP7DnWC6kMWcFf2Vs-YxBNe523SxIakaihOv-iA0eTzFspwVrRWMjrCPKEffwCtVFglcRw' },
  { line: 87, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAStjBSqtnOjKjrVhf48EeCpnejDzAJzmsDlvy45KjFfA8iX9LeKmRlEaKLJA5BT6haNuwf6MEmc1qmcAO-65bYkdpVaOJN7wOTV0JN959BEQiIYNnzq5Z_hDMybyS_qbLMsOwopX6Ri9pTF33MdrPrZRu9fTPR1dhmK2MjiUV9OlIgVA99_BAdYfHvY4iYfXeeENjBoKsx1qfYxsWfqrmU3EVvB_EAmeLz681UnyjZVFYsgN2iYbcd2Qb45--T29fYRg' },
  { line: 90, url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBX7J12TufnpG9q_8r_X3U8XcrePNVJTT1A33O2dFiIJwAE-rOWwGMUwvAryY1x6gtDoGbjxqgouNkzCXBD_rTf3-V9HUkEfdkqFNmW6wxoaqsV3WrMU4_WxBPZ_xjob3jOZrlbwyWrqqPPHt_IvOgZ3_YnVrP3JC5fgRdZqmq6PagxyzOrl4CNZyFDCxEdEbohGrEAbd93AI0It_5zTcyeAhHd_0d7chZV4Yan2lIWiAKSm8E8srzLk16o3I9Mzz9hHg' }
];

function replaceLinks(filePath, replacements) {
  let lines = fs.readFileSync(filePath, 'utf8').split('\n');
  replacements.forEach(rep => {
    let lineIdx = rep.line - 1;
    lines[lineIdx] = lines[lineIdx].replace(/\/images\/basketball_[a-z_0-9]+\.jpg/, rep.url);
  });
  fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
}

replaceLinks('./src/components/ActivitiesView.tsx', activities);
replaceLinks('./src/components/HomeView.tsx', home);
replaceLinks('./src/components/StaffView.tsx', staff);
console.log('Restored specific files');
