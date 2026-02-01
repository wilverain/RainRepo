// Create the AngularJS module
var helloWorldApp = angular.module('helloWorldApp', []);

// Create a controller
helloWorldApp.controller('HelloWorldController', function($scope) {
    $scope.greeting = 'Hello World!';
    $scope.name = '';
});
