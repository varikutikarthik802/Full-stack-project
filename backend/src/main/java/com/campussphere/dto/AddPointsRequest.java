package com.campussphere.dto;

public class AddPointsRequest {
    private String activity;
    private Integer points;

    public AddPointsRequest() {}

    public AddPointsRequest(String activity, Integer points) {
        this.activity = activity;
        this.points = points;
    }

    public String getActivity() { return activity; }
    public void setActivity(String activity) { this.activity = activity; }
    public Integer getPoints() { return points; }
    public void setPoints(Integer points) { this.points = points; }
}
