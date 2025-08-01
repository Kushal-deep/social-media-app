export const API_ENDPOINTS={
    SIGN_UP:'https://social-media-server-v1-awpt.onrender.com/api/auth/signup',
    LOGIN_IN:'https://social-media-server-v1-awpt.onrender.com/api/auth/login',
    LOG_Out:'https://social-media-server-v1-awpt.onrender.com/api/auth/logout',
    GET_LOGGED_IN_USER_INFO:'https://social-media-server-v1-awpt.onrender.com/api/auth/zuku',

    FILE_UPLOAD:'https://social-media-server-v1-awpt.onrender.com/api/post/upload',
    CREATE_POST:'https://social-media-server-v1-awpt.onrender.com/api/post/create',
    GET_POST:'https://social-media-server-v1-awpt.onrender.com/api/post/all-posts',
    GET_MY_POSTS:'https://social-media-server-v1-awpt.onrender.com/api/post/my-posts',
    DELETE_POST:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/post/delete/${postId}`,
    GET_BY_POSTID:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/post/view/${postId}`,
    UPDATE_POST:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/post/update/${postId}`,
    LIKE_POST:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/post/like/${postId}`,
    UNLIKE_POST:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/post/unlike/${postId}`,
    ADD_COMMET:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/comment/create/${postId}`,
    GET_COMMETS_BY_POSTID:(postId)=>`https://social-media-server-v1-awpt.onrender.com/api/comment/${postId}`,
    DeLETE_COMMET:(commentId)=>`https://social-media-server-v1-awpt.onrender.com/api/comment/${commentId}`,
    GET_USER_INFO:(userId)=>`https://social-media-server-v1-awpt.onrender.com/api/user/profile/${userId}`,
    UPDATE_USER_INFO:`https://social-media-server-v1-awpt.onrender.com/api/user/profile`,


}

