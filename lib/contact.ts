export const ZBWER_NAME = "zbwer"
export const ZBWER_INVITE =
  "https://www.feishu.cn/invitation/page/add_contact/?token=23bm5ca7-2bb6-4c0b-be1e-2dd880f67acd&unique_id=yPMWiWxCNxL21cBbGL_W0g=="

/** GitHub Issues base — swap templates / contact methods here before merge. */
export const GITHUB_ISSUES_NEW =
  "https://github.com/ZbWeR/byte-lib/issues/new"

export const FRIEND_LINK_TEMPLATE = "friend-link.yml"
export const DOC_FEEDBACK_TEMPLATE = "doc-feedback.yml"
export const DOC_SUBMISSION_TEMPLATE = "doc-submission.yml"

export const FRIENDS_APPLY_URL = `${GITHUB_ISSUES_NEW}?template=${FRIEND_LINK_TEMPLATE}`

export const DOC_SUBMISSION_URL = `${GITHUB_ISSUES_NEW}?template=${DOC_SUBMISSION_TEMPLATE}`

export type DocFeedbackPrefill = {
  /** Document display title used in the issue title and form field. */
  docName: string
  /** College / category display name. */
  college: string
}

/**
 * Build a GitHub Issue Form URL for document corrections / additions.
 * Prefills `title`, `doc-name`, and `college` to match form input IDs.
 */
export function docFeedbackUrl({ docName, college }: DocFeedbackPrefill) {
  const params = new URLSearchParams({
    template: DOC_FEEDBACK_TEMPLATE,
    title: `[文档反馈] ${docName}`,
    "doc-name": docName,
    college,
  })
  return `${GITHUB_ISSUES_NEW}?${params.toString()}`
}

export const SITE_NAME = "UESTC Byte Lib"
export const SITE_TAGLINE = "成电人的电子图书馆"
export const SITE_URL = "https://www.iuestc.com/"
export const SITE_BLURB =
  "成电人的电子图书馆。按学院收录同学自己整理的期末复习文档。文档正文在飞书，本站负责分类、简介与检索入口。"
